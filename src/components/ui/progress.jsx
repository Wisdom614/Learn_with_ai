import * as React from "react"
import * as ProgressPrimitive from "@radix-ui/react-progress"

import { cn } from "@/lib/utils"

const Progress = React.forwardRef(({ className, value, ...props }, ref) => (
  <ProgressPrimitive.Root
    ref={ref}
    className={cn(
      "relative h-3 w-full overflow-hidden rounded-full bg-primary/10",
      className
    )}
    {...props}>
    <ProgressPrimitive.Indicator
      className="h-full w-full flex-1 bg-gradient-primary transition-all duration-500 ease-out rounded-full"
      style={{ transform: `translateX(-${100 - (value || 0)}%)` }} />
  </ProgressPrimitive.Root>
))
Progress.displayName = ProgressPrimitive.Root.displayName

// Animated progress with glow
const AnimatedProgress = React.forwardRef(({ className, value, showPercentage = false, ...props }, ref) => (
  <div className="relative">
    <ProgressPrimitive.Root
      ref={ref}
      className={cn(
        "relative h-4 w-full overflow-hidden rounded-full bg-primary/10",
        className
      )}
      {...props}>
      <ProgressPrimitive.Indicator
        className="h-full w-full flex-1 bg-gradient-primary transition-all duration-700 ease-out rounded-full shadow-glow"
        style={{ transform: `translateX(-${100 - (value || 0)}%)` }} />
    </ProgressPrimitive.Root>
    {showPercentage && (
      <span className="absolute right-0 -top-6 text-sm font-medium text-foreground">
        {Math.round(value || 0)}%
      </span>
    )}
  </div>
))
AnimatedProgress.displayName = "AnimatedProgress"

export { Progress, AnimatedProgress }
