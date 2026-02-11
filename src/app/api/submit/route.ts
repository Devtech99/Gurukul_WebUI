import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const filePath = path.join(process.cwd(), 'src', 'data', 'details.json');

// Allowed form types
type FormType = 'admission' | 'career' | 'contact';

interface DetailsJSON {
  admission: any[];
  career: any[];
  contact: any[];
}

// POST: Save new form submission
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { formType, data } = body as { formType: FormType; data: any };

    if (!formType || !data) {
      return NextResponse.json({ error: 'Missing formType or data' }, { status: 400 });
    }

    // Default structure
    let existingData: DetailsJSON = {
      admission: [],
      career: [],
      contact: [],
    };

    // Read file if it exists
    if (fs.existsSync(filePath)) {
      const fileContent = fs.readFileSync(filePath, 'utf-8');
      existingData = JSON.parse(fileContent) as DetailsJSON;
    }

    // Append new entry
    existingData[formType].push({
      ...data,
      submittedAt: new Date().toISOString(),
    });

    fs.writeFileSync(filePath, JSON.stringify(existingData, null, 2));
    console.log("Form saved:", existingData[formType].at(-1));

    return NextResponse.json({ message: `${formType} form submitted successfully.` });
  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

// ✅ GET: Fetch all form submissions
export async function GET() {
  try {
    if (!fs.existsSync(filePath)) {
      return NextResponse.json(
        { admission: [], career: [], contact: [] },
        { status: 200 }
      );
    }

    const fileContent = fs.readFileSync(filePath, 'utf-8');
    const data: DetailsJSON = JSON.parse(fileContent);

    return NextResponse.json(data, { status: 200 });
  } catch (error) {
    console.error('GET API Error:', error);
    return NextResponse.json({ error: 'Failed to read data' }, { status: 500 });
  }
}
