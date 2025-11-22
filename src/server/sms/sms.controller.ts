import { Controller, Post, Body, HttpException, HttpStatus } from '@nestjs/common';
import { SmsService } from './sms.service';
import { SendSmsDto } from './dto/send-sms.dto';

@Controller('api/sms')
export class SmsController {
  constructor(private readonly smsService: SmsService) {}

  @Post('send')
  async sendSms(@Body() sendSmsDto: SendSmsDto) {
    try {
      const result = await this.smsService.sendSms(sendSmsDto);
      return {
        success: true,
        message: 'SMS sent successfully',
        data: result,
      };
    } catch (error) {
      throw new HttpException(
        {
          success: false,
          error: error.message || 'Failed to send SMS. Please check your credentials and try again.',
        },
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}