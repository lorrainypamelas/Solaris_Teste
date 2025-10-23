import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-green-50 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold text-green-600">SOLARIS</CardTitle>
          <CardDescription className="text-base">Sistema de Gestão de Consumo de Energia</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <p className="text-center text-muted-foreground">
            Gerencie o consumo de energia da sua residência e economize com dicas personalizadas
          </p>
          <div className="flex flex-col gap-3 mt-4">
            <Button asChild size="lg" className="w-full">
              <Link href="/login">Entrar</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="w-full bg-transparent">
              <Link href="/cadastro">Criar Conta</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
