import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import mongoose, { Model } from "mongoose";

import { Category, CategoryDocument } from "../../schemas/category.schema";
import {
  LedgerEntry,
  LedgerEntryDocument
} from "../../schemas/ledger-entry.schema";

@Injectable()
export class StatsService {
  constructor(
    @InjectModel(LedgerEntry.name)
    private readonly ledgerEntryModel: Model<LedgerEntryDocument>,
    @InjectModel(Category.name)
    private readonly categoryModel: Model<CategoryDocument>
  ) {}

  async getSummary(userId: string) {
    const now = new Date();
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
    const nextMonthStart = new Date(now.getFullYear(), now.getMonth() + 1, 1);

    const entries = await this.ledgerEntryModel
      .find({
        userId: new mongoose.Types.ObjectId(userId),
        occurredAt: {
          $gte: monthStart,
          $lt: nextMonthStart
        }
      })
      .lean();

    const income = entries
      .filter((entry) => entry.type === "income")
      .reduce((sum, entry) => sum + entry.amount, 0);

    const expense = entries
      .filter((entry) => entry.type === "expense")
      .reduce((sum, entry) => sum + entry.amount, 0);

    const categoryMap = new Map<string, number>();

    entries
      .filter((entry) => entry.type === "expense")
      .forEach((entry) => {
        categoryMap.set(
          entry.category,
          (categoryMap.get(entry.category) || 0) + entry.amount
        );
      });

    const categories = Array.from(categoryMap.entries())
      .map(([name, amount]) => ({
        name,
        amount,
        percent: expense > 0 ? Math.round((amount / expense) * 100) : 0
      }))
      .sort((a, b) => b.amount - a.amount)
      .slice(0, 5);

    const customCategoryCount = await this.categoryModel.countDocuments({
      userId: new mongoose.Types.ObjectId(userId),
      type: "expense"
    });

    const recentDays = Array.from({ length: 7 }).map((_, index) => {
      const date = new Date(now);
      date.setDate(now.getDate() - (6 - index));
      const label = `${date.getMonth() + 1}/${date.getDate()}`;
      const dayExpense = entries
        .filter((entry) => entry.type === "expense")
        .filter((entry) => {
          const occurredAt = new Date(entry.occurredAt);
          return (
            occurredAt.getFullYear() === date.getFullYear() &&
            occurredAt.getMonth() === date.getMonth() &&
            occurredAt.getDate() === date.getDate()
          );
        })
        .reduce((sum, entry) => sum + entry.amount, 0);

      return {
        label,
        amount: dayExpense
      };
    });

    return {
      month: `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`,
      income,
      expense,
      balance: income - expense,
      categories,
      insight: expense > income ? "本月支出高于收入，建议关注预算控制。" : "本月收支健康，可以继续保持。",
      customCategoryCount,
      recentDays
    };
  }
}
