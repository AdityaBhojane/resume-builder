import React from 'react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { usePageOverflow } from '@/hooks/usePageOverflow';
import { AlertTriangle, AlertCircle, CheckCircle } from 'lucide-react';

export function OverflowIndicator() {
  const {
    isOverflowing,
    isNearLimit,
    currentHeight,
    maxHeight,
    getOverflowMessage
  } = usePageOverflow();

  const message = getOverflowMessage();

  if (!isOverflowing && !isNearLimit) {
    return (
      <div className="mb-4">
        <Alert className="border-green-200 bg-green-50">
          <CheckCircle className="h-4 w-4 text-green-600" />
          <AlertDescription className="text-green-800">
            Content fits within one page. {(maxHeight - currentHeight) > 50 && 
              `${((maxHeight - currentHeight) / 96).toFixed(1)} inches remaining.`}
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <div className="mb-4 space-y-3">
      {/* Main Warning/Error Alert */}
      <Alert className={isOverflowing ? "border-red-200 bg-red-50" : "border-yellow-200 bg-yellow-50"}>
        {isOverflowing ? (
          <AlertTriangle className="h-4 w-4 text-red-600" />
        ) : (
          <AlertCircle className="h-4 w-4 text-yellow-600" />
        )}
        <AlertTitle className={isOverflowing ? "text-red-800" : "text-yellow-800"}>
          {isOverflowing ? "Page Overflow Detected" : "Approaching Page Limit"}
        </AlertTitle>
        <AlertDescription className={isOverflowing ? "text-red-700" : "text-yellow-700"}>
          {message}
        </AlertDescription>
      </Alert>

      {/* Usage Stats */}
      <Card className="border-gray-200">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium flex items-center gap-2">
            Page Usage
            <Badge variant={isOverflowing ? "destructive" : isNearLimit ? "secondary" : "default"}>
              {Math.round((currentHeight / maxHeight) * 100)}%
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className={`h-2 rounded-full transition-all duration-300 ${
                isOverflowing 
                  ? 'bg-red-500' 
                  : isNearLimit 
                    ? 'bg-yellow-500' 
                    : 'bg-green-500'
              }`}
              style={{ 
                width: `${Math.min(100, (currentHeight / maxHeight) * 100)}%` 
              }}
            />
          </div>
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>Current: {(currentHeight / 96).toFixed(1)}"</span>
            <span>Max: {(maxHeight / 96).toFixed(1)}"</span>
          </div>
        </CardContent>
      </Card>

    </div>
  );
}
