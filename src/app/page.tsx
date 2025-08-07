import { Button } from "@/shadcn/components/ui/button";

export default function Home() {
     return (
          <div className="flex min-h-screen items-center justify-center bg-black">
               <main className="px-6 text-center">
                    <h1 className="mb-6 text-5xl font-bold text-white md:text-7xl">Livia IA</h1>
                    <p className="text-lg font-light text-white md:text-xl">Bienvenidos a Livia IA</p>
                    <Button variant="default" className="mt-5">
                         Hola mundo
                    </Button>
               </main>
          </div>
     );
}
