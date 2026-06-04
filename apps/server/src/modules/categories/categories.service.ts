import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import mongoose, { Model } from "mongoose";

import { Category, CategoryDocument } from "../../schemas/category.schema";
import { CreateCategoryDto } from "./dto/create-category.dto";

const DEFAULT_EXPENSE_CATEGORIES = [
  { name: "餐饮", color: "#D97706", icon: "food" },
  { name: "日用", color: "#84CC16", icon: "bag" },
  { name: "交通", color: "#0EA5E9", icon: "car" },
  { name: "医疗", color: "#EF4444", icon: "plus" },
  { name: "教育", color: "#8B5CF6", icon: "book" }
];

const DEFAULT_INCOME_CATEGORIES = [
  { name: "工资", color: "#10B981", icon: "wallet" },
  { name: "奖金", color: "#14B8A6", icon: "gift" },
  { name: "其他收入", color: "#6366F1", icon: "coin" }
];

@Injectable()
export class CategoriesService {
  constructor(
    @InjectModel(Category.name)
    private readonly categoryModel: Model<CategoryDocument>
  ) {}

  async list(userId: string, type?: "income" | "expense") {
    const objectUserId = new mongoose.Types.ObjectId(userId);

    const customCategories = await this.categoryModel
      .find({
        userId: objectUserId,
        ...(type ? { type } : {})
      })
      .sort({ createdAt: -1 })
      .lean();

    const systemCategories = this.getSystemCategories(type);

    return {
      system: systemCategories,
      custom: customCategories.map((item) => ({
        id: String(item._id),
        name: item.name,
        type: item.type,
        source: item.source,
        color: item.color,
        icon: item.icon
      }))
    };
  }

  async create(payload: CreateCategoryDto) {
    const category = await this.categoryModel.create({
      userId: new mongoose.Types.ObjectId(payload.userId),
      name: payload.name,
      type: payload.type || "expense",
      source: "custom",
      color: payload.color || "#D97706",
      icon: payload.icon || "tag"
    });

    return {
      id: String(category._id),
      name: category.name,
      type: category.type,
      source: category.source,
      color: category.color,
      icon: category.icon
    };
  }

  private getSystemCategories(type?: "income" | "expense") {
    if (type === "income") {
      return DEFAULT_INCOME_CATEGORIES.map((item) => ({
        ...item,
        type: "income",
        source: "system"
      }));
    }

    if (type === "expense") {
      return DEFAULT_EXPENSE_CATEGORIES.map((item) => ({
        ...item,
        type: "expense",
        source: "system"
      }));
    }

    return [
      ...DEFAULT_EXPENSE_CATEGORIES.map((item) => ({
        ...item,
        type: "expense",
        source: "system"
      })),
      ...DEFAULT_INCOME_CATEGORIES.map((item) => ({
        ...item,
        type: "income",
        source: "system"
      }))
    ];
  }
}
