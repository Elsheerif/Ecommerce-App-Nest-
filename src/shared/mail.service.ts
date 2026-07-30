import { Injectable } from '@nestjs/common';

export type MailMessage = {
  to: string;
  subject: string;
  text: string;
};

@Injectable()
export class MailService {
  private readonly sentMessages: MailMessage[] = [];

  async sendMail(message: MailMessage) {
    this.sentMessages.push(message);

    return {
      accepted: [message.to],
      subject: message.subject,
    };
  }

  getSentMessages() {
    return this.sentMessages;
  }
}
