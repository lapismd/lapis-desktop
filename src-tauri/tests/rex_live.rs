//! Live Desktop Rex mirroring against the local Rex Server (LD-REX-002).
//! Opt-in: `REX_LIVE=1 cargo test --test rex_live -- --ignored`.

use lapis_app_protocol::terminal::{MuxCommand, MuxValue};
use lapis_desktop::rex::{DesktopRex, session_root};
use std::time::Duration;

#[test]
#[ignore = "needs a running local Rex Server and REX_LIVE=1"]
fn mirrors_local_rex_sessions_without_destroying_them() {
    if std::env::var("REX_LIVE").as_deref() != Ok("1") {
        return;
    }
    let rex = DesktopRex::from_process();
    let mirror = rex.mirror();
    assert!(mirror.enabled(), "local Rex Server socket is missing");
    let root = std::env::temp_dir();
    let window = "main".to_string();
    let run = |command| {
        mirror
            .command(&window, |cwd| session_root(&root, cwd), command)
            .expect("Rex command")
    };
    let MuxValue::Sessions { sessions } = run(MuxCommand::ListSessions {}) else {
        panic!("list_sessions returned another value");
    };
    let id = sessions
        .first()
        .and_then(|s| s.get("sessionId"))
        .and_then(|id| id.as_str())
        .expect("at least one Rex session")
        .to_string();
    let MuxValue::View { view, window_moves } = run(MuxCommand::Attach {
        session_id: id.clone(),
    }) else {
        panic!("attach returned another value");
    };
    assert!(
        window_moves.is_some(),
        "attach reports the connected capability"
    );
    assert_eq!(view.get("sessionId").and_then(|v| v.as_str()), Some(&*id));
    let events = mirror
        .events(&window, 0, Duration::from_millis(100))
        .expect("events");
    assert!(events.available);
    // Releasing the window detaches; the session must remain in Rex.
    rex.release(&window);
    let MuxValue::Sessions { sessions } = rex
        .mirror()
        .command(
            &window,
            |cwd| session_root(&root, cwd),
            MuxCommand::ListSessions {},
        )
        .expect("list after release")
    else {
        panic!("list_sessions returned another value");
    };
    assert!(
        sessions
            .iter()
            .any(|s| s.get("sessionId").and_then(|v| v.as_str()) == Some(&*id))
    );
    rex.shutdown();
}
