import { TouchvasSmsProvider } from '@novu/providers';
import { ChannelTypeEnum, ICredentials, SmsProviderIdEnum } from '@novu/shared';
import { BaseSmsHandler } from './base.handler';

export class TouchvasSmsHandler extends BaseSmsHandler {
  constructor() {
    super(SmsProviderIdEnum.Touchvas, ChannelTypeEnum.SMS);
  }

  buildProvider(credentials: ICredentials) {
    if (!credentials.baseUrl || !credentials.apiKey || !credentials.from || !credentials.channelId) {
      throw Error('Invalid credentials');
    }

    const config = {
      apiKey: credentials.apiKey,
      channelId: credentials.channelId,
      baseUrl: credentials.baseUrl,
      from: credentials.from,
    };

    this.provider = new TouchvasSmsProvider(config);
  }
}
