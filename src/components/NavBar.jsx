import NavBotton from "./NavBotton";

import SvgPencil from "./Icons/SVGPencil";
import SvgBook from "./Icons/SvgBook";

export default function NavBar() {
    return (
        <nav className="p-2 bg-gray-700 text-white flex flex-col justify-start w-1/7 gap-1">
            <NavBotton tittle={"MATRICULA"} >
                <SvgPencil className="w-3 h-3 text-white" />
            </NavBotton>
            <NavBotton tittle={"Cursos Disponibles"}>
                <SvgBook className="w-3 h-3 text-white" />
            </NavBotton>
            <NavBotton tittle={"Vacantes"}>
                <SvgBook className="w-3 h-3 text-white" />
            </NavBotton>
            <NavBotton tittle={"Horarios"}>
                <SvgBook className="w-3 h-3 text-white" />
            </NavBotton>
            <NavBotton tittle={"Consultas Online"}>
                <SvgBook className="w-3 h-3 text-white" />
            </NavBotton>
            <NavBotton tittle={"Salir"}>
                <SvgBook className="w-3 h-3 text-white" />
            </NavBotton>
        </nav>   
    );
}