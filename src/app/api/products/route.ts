import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  try {
    const data = await request.formData();
    const name = data.get("name") as string;
    const description = data.get("description") as string;
    const price = parseFloat(data.get("price") as string);
    const category = data.get("category") as string;
    const userId = data.get("userId") as string;

    if (!name || !description || isNaN(price) || !category || !userId) {
      return NextResponse.json({ error: "Missing or invalid fields" }, { status: 400 });
    }

    const product = await prisma.product.create({
      data: {
        name,
        description,
        price,
        category,
        userId,
      },
    });

    return NextResponse.json({ product }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to add product" }, { status: 500 });
  }
}
