import type { SlackRepository } from './contracts/SlackRepository';
import { sendEnvironmentSummaryToSlack } from './firebase/slack';

export const slackIntegrationRepository: SlackRepository = {
  sendTaskSummary: sendEnvironmentSummaryToSlack,
};
