//! Loopback OAuth consent for installed plugins: policy for the provider URL
//! and a one-shot listener that receives the redirect.

pub mod loopback;

use url::Url;

/// Hosts a plugin may send the user to for consent.
const CONSENT_HOSTS: &[&str] = &["accounts.google.com"];
const CALLBACK_PATH: &str = "/oauth/callback";

/// The loopback redirect URI the provider will send the browser to.
pub fn redirect_uri(port: u16) -> String {
    format!("http://127.0.0.1:{port}{CALLBACK_PATH}")
}

/// Accept only an https consent URL on a known provider host whose
/// `redirect_uri` is this host's loopback callback on `port`.
pub fn check_consent_url(value: &str, port: u16) -> Result<Url, String> {
    let url = Url::parse(value).map_err(|_| "Invalid consent URL".to_string())?;
    let host = url.host_str().unwrap_or_default();
    if url.scheme() != "https" || !url.username().is_empty() || url.password().is_some() {
        return Err("Consent must use https without credentials".into());
    }
    if !CONSENT_HOSTS.contains(&host) || url.port().is_some() {
        return Err("This provider is not admitted for consent".into());
    }
    let redirect = url
        .query_pairs()
        .find(|(name, _)| name == "redirect_uri")
        .map(|(_, value)| value.into_owned());
    if redirect.as_deref() != Some(redirect_uri(port).as_str()) {
        return Err("The redirect must be this host's loopback callback".into());
    }
    if port < 1024 {
        return Err("Use an unprivileged loopback port".into());
    }
    Ok(url)
}

#[cfg(test)]
mod tests {
    use super::*;

    fn consent(extra: &str) -> String {
        format!(
            "https://accounts.google.com/o/oauth2/v2/auth?client_id=c&redirect_uri=http%3A%2F%2F127.0.0.1%3A53682%2Foauth%2Fcallback&state=s{extra}"
        )
    }

    #[test]
    fn admits_only_google_with_the_loopback_redirect() {
        assert!(check_consent_url(&consent(""), 53682).is_ok());
        assert!(check_consent_url(&consent(""), 53683).is_err());
        assert!(check_consent_url("http://accounts.google.com/x", 53682).is_err());
        assert!(
            check_consent_url(
                &consent("").replace("accounts.google.com", "evil.example"),
                53682
            )
            .is_err()
        );
        assert!(
            check_consent_url(&consent("").replace("https://", "https://u:p@"), 53682).is_err()
        );
        assert!(check_consent_url(&consent("").replace(".com/", ".com:8443/"), 53682).is_err());
        assert!(check_consent_url("not a url", 53682).is_err());
        assert!(check_consent_url(&consent("").replace("53682", "80"), 80).is_err());
    }
}
