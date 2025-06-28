"use client"

import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import Image from "next/image"

interface PaymentMethodProps {
  selectedMethod: string
  setSelectedMethod: (method: string) => void
}

export function PaymentMethod({ selectedMethod, setSelectedMethod }: PaymentMethodProps) {
  return (
    <RadioGroup value={selectedMethod} onValueChange={setSelectedMethod} className="space-y-4">
      <div className="flex items-center space-x-2 rounded-md border p-4">
        <RadioGroupItem value="paypay" id="paypay" />
        <Label htmlFor="paypay" className="flex flex-1 items-center gap-2 cursor-pointer">
          <div className="w-8 h-8 relative">
            <Image src="/generic-mobile-payment.png" alt="PayPay" width={32} height={32} />
          </div>
          <span>PayPay</span>
        </Label>
      </div>

      <div className="flex items-center space-x-2 rounded-md border p-4">
        <RadioGroupItem value="credit_card" id="credit_card" />
        <Label htmlFor="credit_card" className="flex flex-1 items-center gap-2 cursor-pointer">
          <div className="w-8 h-8 relative">
            <Image src="/placeholder.svg?key=wtuwb" alt="クレジットカード" width={32} height={32} />
          </div>
          <span>クレジットカード</span>
        </Label>
      </div>

      <div className="flex items-center space-x-2 rounded-md border p-4">
        <RadioGroupItem value="bank_transfer" id="bank_transfer" />
        <Label htmlFor="bank_transfer" className="flex flex-1 items-center gap-2 cursor-pointer">
          <div className="w-8 h-8 relative">
            <Image src="/bank-transfer.png" alt="銀行振込" width={32} height={32} />
          </div>
          <span>銀行振込</span>
        </Label>
      </div>

      <div className="flex items-center space-x-2 rounded-md border p-4">
        <RadioGroupItem value="convenience_store" id="convenience_store" />
        <Label htmlFor="convenience_store" className="flex flex-1 items-center gap-2 cursor-pointer">
          <div className="w-8 h-8 relative">
            <Image src="/convenience-store-payment.png" alt="コンビニ支払い" width={32} height={32} />
          </div>
          <span>コンビニ支払い</span>
        </Label>
      </div>
    </RadioGroup>
  )
}
