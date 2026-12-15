import { Inject, Injectable } from '@nestjs/common';
import {
  createClerkClient,
  verifyToken as verifyTokenClerk,
  ClerkClient as Clerk,
} from '@clerk/backend';
import { type ConfigType } from '@nestjs/config';

import config from 'src/config.js';

@Injectable()
export class ClerkClient {
  private readonly clerkClient: Clerk;

  constructor(
    @Inject(config.KEY) private configService: ConfigType<typeof config>,
  ) {
    const { clerkSecretKey, clerkPublishableKey } = this.configService.auth;
    this.clerkClient = createClerkClient({
      secretKey: clerkSecretKey,
      publishableKey: clerkPublishableKey,
    });
  }

  async verifyToken(token: string | undefined) {
    if (!token) return Promise.resolve(null);
    const decodedToken = await verifyTokenClerk(token, {
      secretKey: this.configService.auth.clerkSecretKey,
    });
    return { sub: decodedToken.sub };
  }

  async getUserDetailsToToken(userId: string) {
    const user = await this.clerkClient.users.getUser(userId);
    console.log('user.id', user?.id);
    if (!user) return null;
    const { banned, id, locked } = user;
    return { sub: id, banned, locked };
  }

  async getUserInfo(userId: string) {
    const user = await this.clerkClient.users.getUser(userId);
    if (!user) return null;
    return user;
  }

  async getOrganizationInfo(orgId: string) {
    const organization = await this.clerkClient.organizations.getOrganization({
      organizationId: orgId,
    });
    if (!organization) return null;
    return organization;
  }
}
