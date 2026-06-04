import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import mongoose, { Model } from "mongoose";

import { LedgerEntry, LedgerEntryDocument } from "../../schemas/ledger-entry.schema";
import { CreateLedgerEntryDto } from "./dto/create-ledger-entry.dto";

@Injectable()
export class LedgerService {
  constructor(
    @InjectModel(LedgerEntry.name)
    private readonly ledgerEntryModel: Model<LedgerEntryDocument>
  ) {}

  async listEntries(userId: string, month?: string) {
    const { monthStart, nextMonthStart, monthLabel } = this.resolveMonth(month);

    const entries = await this.ledgerEntryModel
      .find({
        userId: new mongoose.Types.ObjectId(userId),
        occurredAt: {
          $gte: monthStart,
          $lt: nextMonthStart
        }
      })
      .sort({ occurredAt: -1, createdAt: -1 })
      .lean();

    const items = entries.map((entry) => ({
      id: String(entry._id),
      type: entry.type,
      amount: entry.amount,
      category: entry.category,
      note: entry.note,
      occurredAt: entry.occurredAt,
      memberName: entry.memberName || "Self",
      ledgerName: entry.ledgerName || "Family Ledger"
    }));

    const income = items
      .filter((item) => item.type === "income")
      .reduce((sum, item) => sum + item.amount, 0);

    const expense = items
      .filter((item) => item.type === "expense")
      .reduce((sum, item) => sum + item.amount, 0);

    return {
      month: monthLabel,
      income,
      expense,
      balance: income - expense,
      items
    };
  }

  async createEntry(payload: CreateLedgerEntryDto) {
    const entry = await this.ledgerEntryModel.create({
      userId: new mongoose.Types.ObjectId(payload.userId),
      type: payload.type,
      amount: payload.amount,
      category: payload.category,
      note: payload.note || "",
      occurredAt: new Date(payload.occurredAt),
      memberName: payload.memberName || "Self",
      ledgerName: payload.ledgerName || "Family Ledger"
    });

    return {
      id: String(entry._id),
      message: "created"
    };
  }

  private resolveMonth(month?: string) {
    const now = new Date();

    if (!month) {
      const currentMonthStart = new Date(now.getFullYear(), now.getMonth(), 1);
      return {
        monthStart: currentMonthStart,
        nextMonthStart: new Date(now.getFullYear(), now.getMonth() + 1, 1),
        monthLabel: `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`
      };
    }

    const [yearText, monthText] = month.split("-");
    const year = Number(yearText);
    const monthValue = Number(monthText);
    const monthStart = new Date(year, monthValue - 1, 1);

    return {
      monthStart,
      nextMonthStart: new Date(year, monthValue, 1),
      monthLabel: `${yearText}-${monthText}`
    };
  }
}
