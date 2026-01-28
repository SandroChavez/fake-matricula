import Header from "../components/header";
import Footer from "../components/Footer";
import NavBar from "../components/NavBar";
import InformationSection from "../components/InformationSection";
import Turn from "../components/Turn";

export default function Tuition() {
    return (
            <div className="flex flex-col h-screen w-full">
                <Header />
                <main className="flex flex-1  bg-white">
                    <NavBar />
                    <div className="flex w-6/7">
                        <div className="w-4/7">
                            {/*Espera tu turno*/}
                            <InformationSection title="Espera tu turno" color="red" alert="Mensaje">
                                <div className="py-2">
                                    <h2 className="text-black text-start">Turno terminado</h2>
                                    <p className="text-black text-start text-xs">Tu turno ya ha terminado, puedes esperar a que se vuelva a Aperturar.</p>
                                </div>
                            </InformationSection>

                            {/*Noticias*/}
                            <InformationSection title="Noticias" color="red" alert="¡Importante!">
                                <div className="flex justify-between items-center w-full">
                                    <h2 className="text-black">Reglamento de matricula para alumnos de pregrado</h2>
                                    <p className="text-black">12 de Agosto del 2019</p>
                                </div>
                                <button></button>
                            </InformationSection>
                        </div>
                        <div className="w-3/7 bg-gray-100 ">
                            <Turn turn={1} end={{ day: "09/01", time: "23:59" }} />
                        </div>
                    </div>
                </main>
                <Footer />
            </div>
    );
}