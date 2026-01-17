"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { generatePoemAction } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Heart, Loader2, Wand2 } from "lucide-react";
import { Typewriter } from "./typewriter";

const formSchema = z.object({
  name1: z.string().min(2, "Veuillez entrer un nom d'au moins 2 caractères."),
  name2: z.string().min(2, "Veuillez entrer un nom d'au moins 2 caractères."),
});

export default function PoemGenerator() {
  const [isPending, startTransition] = useTransition();
  const [poem, setPoem] = useState<string | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name1: "",
      name2: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    setPoem(null);
    startTransition(async () => {
      const result = await generatePoemAction(values);
      if (result.success && result.poem) {
        setPoem(result.poem);
      } else {
        toast({
          variant: "destructive",
          title: "Erreur",
          description: result.error,
        });
      }
    });
  }

  return (
    <div className="space-y-8">
      <Card className="border-2 border-primary/20 bg-card/80 shadow-lg backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center justify-center gap-2 font-headline text-2xl">
            <Heart className="h-6 w-6 text-primary" />
            Vos Noms
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FormField
                  control={form.control}
                  name="name1"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Votre Prénom</FormLabel>
                      <FormControl>
                        <Input placeholder="ex: Juliette" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="name2"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Prénom du Partenaire</FormLabel>
                      <FormControl>
                        <Input placeholder="ex: Roméo" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <Button type="submit" disabled={isPending} className="w-full" size="lg">
                {isPending ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Wand2 className="mr-2 h-4 w-4" />
                )}
                Générer le Poème
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {isPending && !poem && (
        <div className="flex flex-col items-center justify-center gap-4 rounded-lg bg-card/80 p-8 text-center backdrop-blur-sm">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-muted-foreground">La muse de l'amour est en train d'écrire...</p>
        </div>
      )}

      {poem && (
        <Card className="animate-in fade-in-50 slide-in-from-bottom-5 duration-500 border-2 border-secondary/20 bg-card/80 shadow-lg backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-center font-headline text-2xl">Votre Poème d'Amour</CardTitle>
          </CardHeader>
          <CardContent className="whitespace-pre-wrap text-left font-body text-lg leading-relaxed">
            <Typewriter text={poem} />
          </CardContent>
        </Card>
      )}
    </div>
  );
}
