import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function POST(request: Request) {
  try {
    const { tokenName, type, note } = await request.json();

    if (!tokenName) {
      return NextResponse.json({ error: 'Token name is required' }, { status: 400 });
    }

    // 1. Insert into Supabase database (if configured)
    if (supabase) {
      const { error } = await supabase
        .from('tokens')
        .insert([
          { 
            title: tokenName,
            status: 'pending',
            type: type || 'standard'
          }
        ]);
        
      if (error) {
        console.error("Supabase insert error:", error);
        // We continue even if DB fails so the notification still goes out
      }
    }

    // 2. Send WhatsApp Notification via Twilio
    const twilioSid = process.env.TWILIO_ACCOUNT_SID;
    const twilioToken = process.env.TWILIO_AUTH_TOKEN;
    const twilioFrom = process.env.TWILIO_WHATSAPP_FROM; // e.g., 'whatsapp:+14155238886'
    const twilioTo = process.env.TWILIO_WHATSAPP_TO;     // e.g., 'whatsapp:+1234567890'

    if (twilioSid && twilioToken && twilioFrom && twilioTo) {
      const isEmergency = type === 'emergency';
      const prefix = isEmergency ? '🚨🚨 *EMERGENCY ALERT* 🚨🚨\n\n' : '✨ *New Favor Token Redeemed!* ✨\n\n';
      const messageBody = `${prefix}*Action Required:* ${tokenName}\n*Note:* "${note || 'No notes, get to work!'}"`;

      const twilioUrl = `https://api.twilio.com/2010-04-01/Accounts/${twilioSid}/Messages.json`;
      
      const params = new URLSearchParams();
      params.append('To', twilioTo);
      params.append('From', twilioFrom);
      params.append('Body', messageBody);

      const twilioResponse = await fetch(twilioUrl, {
        method: 'POST',
        headers: {
          'Authorization': 'Basic ' + Buffer.from(`${twilioSid}:${twilioToken}`).toString('base64'),
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: params
      });

      if (!twilioResponse.ok) {
        const errorText = await twilioResponse.text();
        console.error("Twilio WhatsApp Error:", errorText);
      }
    } else {
      console.log("Twilio credentials not fully configured. Skipping WhatsApp notification.");
      console.log(`Mock Notification -> Action: ${tokenName}`);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("API Route Error:", error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
