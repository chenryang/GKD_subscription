import { checkSubscription } from '@gkd-kit/tools';
import { withScreenTimeRules } from '../private/screen-time';
import upstreamSubscription from '../src/subscription';

const subscription = withScreenTimeRules(upstreamSubscription);
checkSubscription(subscription);

export default subscription;
