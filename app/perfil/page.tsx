"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, Plus, Trash2, Save } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { Toaster } from "@/components/ui/toaster"

interface Residencia {
  id: string
  nome: string
  endereco: string
  cidade: string
  estado: string
}

export default function PerfilPage() {
  const { toast } = useToast()

  // Estado do perfil do usuário
  const [perfil, setPerfil] = useState({
    nome: "João Silva",
    telefone: "(11) 98765-4321",
    estado: "SP",
  })

  // Estado das residências
  const [residencias, setResidencias] = useState<Residencia[]>([
    {
      id: "1",
      nome: "Casa Principal",
      endereco: "Rua das Flores, 123",
      cidade: "São Paulo",
      estado: "SP",
    },
  ])

  const [novaResidencia, setNovaResidencia] = useState({
    nome: "",
    endereco: "",
    cidade: "",
    estado: "",
  })

  const estados = [
    "AC",
    "AL",
    "AP",
    "AM",
    "BA",
    "CE",
    "DF",
    "ES",
    "GO",
    "MA",
    "MT",
    "MS",
    "MG",
    "PA",
    "PB",
    "PR",
    "PE",
    "PI",
    "RJ",
    "RN",
    "RS",
    "RO",
    "RR",
    "SC",
    "SP",
    "SE",
    "TO",
  ]

  const handleSalvarPerfil = () => {
    toast({
      title: "Perfil atualizado!",
      description: "Suas informações foram salvas com sucesso.",
    })
  }

  const handleAdicionarResidencia = () => {
    if (!novaResidencia.nome || !novaResidencia.endereco || !novaResidencia.cidade || !novaResidencia.estado) {
      toast({
        title: "Erro",
        description: "Preencha todos os campos da residência.",
        variant: "destructive",
      })
      return
    }

    const residencia: Residencia = {
      id: Date.now().toString(),
      ...novaResidencia,
    }

    setResidencias([...residencias, residencia])
    setNovaResidencia({ nome: "", endereco: "", cidade: "", estado: "" })

    toast({
      title: "Residência adicionada!",
      description: "A nova residência foi cadastrada com sucesso.",
    })
  }

  const handleRemoverResidencia = (id: string) => {
    setResidencias(residencias.filter((r) => r.id !== id))
    toast({
      title: "Residência removida",
      description: "A residência foi excluída com sucesso.",
    })
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <Link href="/">
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar
            </Button>
          </Link>
          <h1 className="text-3xl font-bold">Meu Perfil</h1>
          <p className="text-muted-foreground">Gerencie suas informações pessoais e residências</p>
        </div>

        {/* Informações Pessoais */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Informações Pessoais</CardTitle>
            <CardDescription>Atualize seus dados de contato e localização</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="nome">Nome Completo</Label>
              <Input
                id="nome"
                value={perfil.nome}
                onChange={(e) => setPerfil({ ...perfil, nome: e.target.value })}
                placeholder="Seu nome completo"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="telefone">Telefone</Label>
              <Input
                id="telefone"
                value={perfil.telefone}
                onChange={(e) => setPerfil({ ...perfil, telefone: e.target.value })}
                placeholder="(00) 00000-0000"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="estado">Estado</Label>
              <Select value={perfil.estado} onValueChange={(value) => setPerfil({ ...perfil, estado: value })}>
                <SelectTrigger id="estado">
                  <SelectValue placeholder="Selecione seu estado" />
                </SelectTrigger>
                <SelectContent>
                  {estados.map((estado) => (
                    <SelectItem key={estado} value={estado}>
                      {estado}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Button onClick={handleSalvarPerfil} className="w-full">
              <Save className="w-4 h-4 mr-2" />
              Salvar Alterações
            </Button>
          </CardContent>
        </Card>

        {/* Residências Cadastradas */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Minhas Residências</CardTitle>
            <CardDescription>Gerencie as unidades vinculadas ao seu perfil</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {residencias.map((residencia) => (
              <div key={residencia.id} className="flex items-start justify-between p-4 border rounded-lg bg-muted/50">
                <div className="flex-1">
                  <h4 className="font-semibold">{residencia.nome}</h4>
                  <p className="text-sm text-muted-foreground">{residencia.endereco}</p>
                  <p className="text-sm text-muted-foreground">
                    {residencia.cidade} - {residencia.estado}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleRemoverResidencia(residencia.id)}
                  className="text-destructive hover:text-destructive"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Adicionar Nova Residência */}
        <Card>
          <CardHeader>
            <CardTitle>Adicionar Nova Residência</CardTitle>
            <CardDescription>Cadastre uma nova unidade ao seu perfil</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="nome-residencia">Nome da Residência</Label>
              <Input
                id="nome-residencia"
                value={novaResidencia.nome}
                onChange={(e) => setNovaResidencia({ ...novaResidencia, nome: e.target.value })}
                placeholder="Ex: Casa de Praia, Apartamento"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="endereco">Endereço</Label>
              <Input
                id="endereco"
                value={novaResidencia.endereco}
                onChange={(e) => setNovaResidencia({ ...novaResidencia, endereco: e.target.value })}
                placeholder="Rua, número, complemento"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="cidade">Cidade</Label>
                <Input
                  id="cidade"
                  value={novaResidencia.cidade}
                  onChange={(e) => setNovaResidencia({ ...novaResidencia, cidade: e.target.value })}
                  placeholder="Sua cidade"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="estado-residencia">Estado</Label>
                <Select
                  value={novaResidencia.estado}
                  onValueChange={(value) => setNovaResidencia({ ...novaResidencia, estado: value })}
                >
                  <SelectTrigger id="estado-residencia">
                    <SelectValue placeholder="UF" />
                  </SelectTrigger>
                  <SelectContent>
                    {estados.map((estado) => (
                      <SelectItem key={estado} value={estado}>
                        {estado}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Button onClick={handleAdicionarResidencia} className="w-full">
              <Plus className="w-4 h-4 mr-2" />
              Adicionar Residência
            </Button>
          </CardContent>
        </Card>
      </div>
      <Toaster />
    </div>
  )
}
