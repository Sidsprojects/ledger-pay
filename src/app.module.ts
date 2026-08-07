import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './modules/users/users.module';
import { AccountsModule } from './modules/accounts/accounts.module';
import { TransactionsModule } from './modules/transactions/transactions.module';
import { LedgerModule } from './modules/ledger/ledger.module';
import { AuthModule } from './modules/auth/auth.module';

@Module({
  imports: [UsersModule, AccountsModule, TransactionsModule, LedgerModule, AuthModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
