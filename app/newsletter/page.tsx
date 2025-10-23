"use client"

import Link from "next/link"
import { Button } from "../ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card"
import { ArrowLeft } from "lucide-react"

export default function NewsletterPage() {
  return (
    <div className="min-h-screen bg-gray-100 text-black flex items-center justify-center p-4">
      <div className="container max-w-lg mx-auto">
        <Link href="/">
          <Button variant="ghost" className="mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" /> Voltar
          </Button>
        </Link>

        <Card>
          <CardHeader>
            <CardTitle>Newsletter</CardTitle>
            <CardDescription>Inscreva-se para receber novidades e atualizações.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Esta funcionalidade estará disponível em breve.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
