import nlp from 'compromise';
export type ParsedSms = {
raw: string;
amount: number | null;
currency?: string | null;
merchant?: string | null;
inferredCategory?: string;
};


export function parseBankSms(raw: string): ParsedSms {
const text = raw || '';
const doc = nlp(text);


// amount (handles simple formats like ₹1,234.56 or 1,234.56)
const amountMatch = text.match(/([₹$€]|INR)?\s?([0-9]{1,3}(?:,[0-9]{3})*(?:\.[0-9]{1,2})?|[0-9]+(?:\.[0-9]{1,2})?)/);
const amount = amountMatch ? parseFloat(amountMatch[2].replace(/,/g, '')) : null;
const currency = amountMatch && amountMatch[1] ? amountMatch[1] : null;


// merchant heuristic: pick the first proper noun/group
const merchant = doc.match('#ProperNoun+').first().text() || doc.match('#Noun+').first().text() || null;


// simple rule-based category inference (extend over time)
let inferredCategory = 'uncategorized';
const low = text.toLowerCase();
if (/fuel|petrol|diesel|gas\b/.test(low)) inferredCategory = 'Transport';
else if (/grocery|supermarket|mart|store|shop|bigbazaar|dmart|reliance/i.test(low)) inferredCategory = 'Groceries';
else if (/upi|paytm|googlepay|phonepe|bank transfer/i.test(low)) inferredCategory = 'Transfers';


return { raw: text, amount, currency, merchant: merchant || null, inferredCategory };
}