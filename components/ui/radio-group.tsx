"use client"

import * as React from "react"
import * as RadioGroupPrimitive from "@radix-ui/react-radio-group"
import { Circle } from "lucide-react"

import { cn } from "@/lib/utils"

const RadioGroup = React.forwardRef<
  React.ElementRef<typeof RadioGroupPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Root>
>(({ className, ...props }, ref) => (
  <RadioGroupPrimitive.Root ref={ref} className={cn("grid gap-3 sm:grid-cols-2", className)} {...props} />
))
RadioGroup.displayName = RadioGroupPrimitive.Root.displayName

const RadioGroupItem = React.forwardRef<
  React.ElementRef<typeof RadioGroupPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Item>
>(({ className, ...props }, ref) => (
  <RadioGroupPrimitive.Item
    ref={ref}
    className={cn(
      "group peer flex h-auto w-full items-start gap-3 rounded-lg border border-input bg-white p-4 text-left transition-all",
      "hover:border-ink/40",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30",
      "data-[state=checked]:border-ink data-[state=checked]:bg-paper-deep/60 data-[state=checked]:shadow-[inset_0_0_0_1px_hsl(var(--ink))]",
      className,
    )}
    {...props}
  >
    <span
      aria-hidden
      className="mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full border-2 border-input text-ink transition-colors group-data-[state=checked]:border-ink group-data-[state=checked]:bg-signal"
    >
      <Circle className="h-2 w-2 fill-current stroke-none opacity-0 transition-opacity group-data-[state=checked]:opacity-100" />
    </span>
    {props.children}
  </RadioGroupPrimitive.Item>
))
RadioGroupItem.displayName = RadioGroupPrimitive.Item.displayName

export { RadioGroup, RadioGroupItem }
