import type { SlackTaskSummaryPayload } from '../../models/slack';

export interface SlackRepository {
  sendTaskSummary: (payload: SlackTaskSummaryPayload) => Promise<void>;
}
