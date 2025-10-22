"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Terminal, AlertCircle, CheckCircle2 } from "lucide-react"

export default function LearnComponentsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-bold text-gray-900">
            🧩 Learn Components
          </h1>
          <p className="text-xl text-gray-600">
            Components are reusable pieces of UI. Here are real examples!
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>1. Button Components</CardTitle>
            <CardDescription>
              Buttons are used for actions. Same component, different styles!
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap gap-4">
              <Button>Default Button</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="destructive">Delete</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="link">Link Button</Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>2. Card Components</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle>Product 1</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>This is a reusable card component!</p>
                </CardContent>
                <CardFooter>
                  <Button className="w-full">Buy Now</Button>
                </CardFooter>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Product 2</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>Same component, different content!</p>
                </CardContent>
                <CardFooter>
                  <Button className="w-full">Buy Now</Button>
                </CardFooter>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Product 3</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>We use the same Card 3 times!</p>
                </CardContent>
                <CardFooter>
                  <Button className="w-full">Buy Now</Button>
                </CardFooter>
              </Card>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>3. Form Components</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="your@email.com" />
            </div>
            <Button>Submit Form</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>4. Badge Components</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              <Badge>Default</Badge>
              <Badge variant="secondary">Secondary</Badge>
              <Badge variant="destructive">Error</Badge>
              <Badge className="bg-green-500">New</Badge>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">
          <CardHeader>
            <CardTitle className="text-2xl">🎉 You are Learning Components!</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <p>✅ Components are reusable pieces of UI</p>
            <p>✅ Write once, use everywhere</p>
            <p>✅ Easy to maintain and update</p>
          </CardContent>
        </Card>

      </div>
    </div>
  )
}