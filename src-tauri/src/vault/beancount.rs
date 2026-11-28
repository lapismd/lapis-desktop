//! Desktop-owned Beancount executor selection over an admitted Core client.

use lapis_app_core::services::{
    BeancountExecutionError, BeancountExecutor, Client, Result as ServiceResult,
};
use lapis_app_protocol::beancount::{BeancountServiceReply, BeancountServiceRequest};
use std::sync::Arc;

pub struct BeancountHost {
    executor: Arc<dyn BeancountExecutor>,
}

impl BeancountHost {
    pub fn new(executor: Arc<dyn BeancountExecutor>) -> Self {
        Self { executor }
    }

    pub fn executor(&self) -> Arc<dyn BeancountExecutor> {
        self.executor.clone()
    }

    pub fn execute(
        &self,
        client: &Client,
        request: BeancountServiceRequest,
    ) -> ServiceResult<BeancountServiceReply> {
        client.beancount_request(request, self.executor.as_ref())
    }
}

impl Default for BeancountHost {
    fn default() -> Self {
        Self::new(Arc::new(|_request: &BeancountServiceRequest| {
            Err(BeancountExecutionError::Unavailable)
        }))
    }
}
