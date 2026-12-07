use super::{CALLBACK_PATH, redirect_uri};
use std::{io, time::Duration};
use tokio::{
    io::{AsyncReadExt, AsyncWriteExt},
    net::{TcpListener, TcpStream},
    time::timeout,
};

const PAGE: &str = "<!doctype html><meta charset=utf-8><title>Lapis</title>\
<p>You can close this window and return to Lapis.</p>";
const MAX_REQUEST: usize = 8192;

/// The redirect URL when `request` is a GET of the callback path.
fn callback(request: &str, port: u16) -> Option<String> {
    let line = request.lines().next()?;
    let mut parts = line.split_whitespace();
    let (method, target) = (parts.next()?, parts.next()?);
    let path = target.split('?').next()?;
    (method == "GET" && path == CALLBACK_PATH)
        .then(|| format!("{}{}", redirect_uri(port), &target[path.len()..]))
}

async fn reply(stream: &mut TcpStream, status: &str, body: &str) {
    let head = format!(
        "HTTP/1.1 {status}\r\ncontent-type: text/html\r\ncontent-length: {}\r\nconnection: close\r\ncache-control: no-store\r\n\r\n",
        body.len()
    );
    let _ = stream.write_all(head.as_bytes()).await;
    let _ = stream.write_all(body.as_bytes()).await;
    let _ = stream.shutdown().await;
}

async fn read_request(stream: &mut TcpStream) -> String {
    let mut buffer = vec![0; MAX_REQUEST];
    let mut used = 0;
    while used < buffer.len() {
        match timeout(Duration::from_secs(5), stream.read(&mut buffer[used..])).await {
            Ok(Ok(n)) if n > 0 => used += n,
            _ => break,
        }
        if buffer[..used].windows(4).any(|w| w == b"\r\n\r\n") {
            break;
        }
    }
    String::from_utf8_lossy(&buffer[..used]).into_owned()
}

/// Bind the loopback port before the browser opens so the redirect cannot be missed.
pub async fn bind(port: u16) -> io::Result<TcpListener> {
    TcpListener::bind(("127.0.0.1", port)).await
}

/// Wait for one browser redirect to the callback path and return its full URL.
/// Other requests, such as favicons, get a 404 and do not end the wait.
pub async fn receive(listener: TcpListener, port: u16, limit: Duration) -> io::Result<String> {
    let wait = async {
        loop {
            let (mut stream, _) = listener.accept().await?;
            let request = read_request(&mut stream).await;
            match callback(&request, port) {
                Some(url) => {
                    reply(&mut stream, "200 OK", PAGE).await;
                    return Ok(url);
                }
                None => reply(&mut stream, "404 Not Found", "").await,
            }
        }
    };
    timeout(limit, wait)
        .await
        .map_err(|_| io::Error::new(io::ErrorKind::TimedOut, "Sign-in timed out"))?
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn recognises_only_the_callback_get() {
        assert_eq!(
            callback("GET /oauth/callback?code=a&state=b HTTP/1.1\r\n\r\n", 53682).as_deref(),
            Some("http://127.0.0.1:53682/oauth/callback?code=a&state=b")
        );
        assert!(callback("GET /favicon.ico HTTP/1.1\r\n", 53682).is_none());
        assert!(callback("POST /oauth/callback?code=a HTTP/1.1\r\n", 53682).is_none());
        assert!(callback("", 53682).is_none());
    }

    async fn get(port: u16, target: &str) -> String {
        let mut stream = TcpStream::connect(("127.0.0.1", port)).await.unwrap();
        stream
            .write_all(format!("GET {target} HTTP/1.1\r\nhost: x\r\n\r\n").as_bytes())
            .await
            .unwrap();
        let mut text = String::new();
        stream.read_to_string(&mut text).await.unwrap();
        text
    }

    #[tokio::test]
    async fn returns_the_redirect_after_ignoring_other_requests() {
        let listener = bind(0).await.unwrap();
        let port = listener.local_addr().unwrap().port();
        let wait = tokio::spawn(receive(listener, port, Duration::from_secs(5)));
        assert!(get(port, "/favicon.ico").await.starts_with("HTTP/1.1 404"));
        assert!(
            get(port, "/oauth/callback?code=c&state=s")
                .await
                .contains("close this window")
        );
        assert_eq!(
            wait.await.unwrap().unwrap(),
            format!("http://127.0.0.1:{port}/oauth/callback?code=c&state=s")
        );
    }

    #[tokio::test]
    async fn times_out_without_a_redirect() {
        let listener = bind(0).await.unwrap();
        let port = listener.local_addr().unwrap().port();
        let error = receive(listener, port, Duration::from_millis(50))
            .await
            .unwrap_err();
        assert_eq!(error.kind(), io::ErrorKind::TimedOut);
    }
}
