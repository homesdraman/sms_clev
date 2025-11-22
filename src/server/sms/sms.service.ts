import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';
import { SendSmsDto } from './dto/send-sms.dto';

@Injectable()
export class SmsService {
  private readonly logger = new Logger(SmsService.name);

  constructor(private configService: ConfigService) {}

  async sendSms(sendSmsDto: SendSmsDto) {
    const { phoneNumber, message } = sendSmsDto;

    const octopushConfig = {
      method: 'post',
      url: 'https://api.octopush.com/v1/public/sms-campaign/send',
      headers: {
        'api-login': this.configService.get('OCTOPUSH_LOGIN'),
        'api-key': this.configService.get('OCTOPUSH_API_KEY'),
        'Content-Type': 'application/json',
        'cache-control': 'no-cache',
      },
      data: {
        recipients: [
          {
            phone_number: phoneNumber,
          },
        ],
        text: message,
        type: 'sms_premium',
        purpose: 'alert',
        sender: this.configService.get('OCTOPUSH_SENDER') || 'SMS_TOOL',
      },
    };

    try {
      const response = await axios(octopushConfig);
      
      if (response.data) {
        this.logger.log(`SMS sent successfully to ${phoneNumber}`);
        return response.data;
      } else {
        throw new Error('Failed to send SMS');
      }
    } catch (error) {
      this.logger.error('SMS sending error:', error.response?.data || error.message);
      throw new Error(error.response?.data?.message || 'Failed to send SMS');
    }
  }
}