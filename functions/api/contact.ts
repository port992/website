import { handleContactRequest } from '../../server/contact.handler';

export function onRequest(
  context: { request: Request },
): Promise<Response> {
  return handleContactRequest(context.request);
}
