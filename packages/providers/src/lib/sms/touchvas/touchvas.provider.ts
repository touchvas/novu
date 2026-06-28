import { SmsProviderIdEnum } from '@novu/shared';
import {
  ChannelTypeEnum,
  ISendMessageSuccessResponse,
  ISmsOptions,
  ISmsProvider
} from '@novu/stateless';
import { BaseProvider, CasingEnum } from '../../../base.provider';

export class TouchvasSmsProvider extends BaseProvider implements ISmsProvider {
  protected casing = CasingEnum.CAMEL_CASE;

  id = SmsProviderIdEnum.Touchvas;
  channelType = ChannelTypeEnum.SMS as ChannelTypeEnum.SMS;

  constructor(
    private config: {
      apiKey: string;
      channelId: string;
      from?: string;
      baseUrl?: string;
    }
  ) {
    super();
  }

  async sendMessage(
    options: ISmsOptions,
    bridgeProviderData: any = {}
  ): Promise<ISendMessageSuccessResponse> {
    const baseUrl = this.config.baseUrl || 'https://api.touchvas.com';
    const from = options.from || this.config.from;
    const channelId = this.config.channelId;

    const payload = this.transform(bridgeProviderData, {
      from: from,
      channelId: channelId,
      to: options.to,
      message: options.content,
    }).body;

    const response = await fetch(`${baseUrl.replace(/\/$/, '')}/v1/send-sms`, {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'apiKey': this.config.apiKey,
      },
      body: JSON.stringify(payload),
      agent: (this.config as any).agent || undefined,
    } as any);

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Touchvas gateway transmission rejected with code ${response.status}: ${errorText}`);
    }

    const data = await response.json();

    return {
      id: data?.transaction_id?.toString(),
      date: new Date().toISOString(),
    };
  }

  /**
   * 🌟 INBOUND WEBHOOK TELEMETRY PARSER
   * Uses plain objects to match the underlying framework expectations perfectly.
   */
  getChannelWebhookStatus(data: { body: any; query: any; headers: any }): { id: string; status: string; error?: string } {
    const { body } = data;

    const carrierTransactionId = body?.transaction_id?.toString();
    const carrierStatus = body?.status; // DELIVERED, PENDING, CANCALLED

    // Map your platform's statuses to standard string values Novu's engine expects
    let finalStatus = 'sent';

    if (carrierStatus === 'DELIVERED') {
      finalStatus = 'delivered';
    } else if (carrierStatus === 'CANCALLED') {
      finalStatus = 'failed';
    } else if (carrierStatus === 'PENDING') {
      finalStatus = 'pending';
    }

    return {
      id: carrierTransactionId,
      status: finalStatus,
      error: carrierStatus === 'CANCALLED' ? 'Delivery cancelled by carrier routing engine' : undefined,
    };
  }
}
