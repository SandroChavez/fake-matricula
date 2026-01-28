export default function Header() {
    return (
        <header className="flex bg-sky-500  text-white w-full ">
            <div className="flex justify-center items-center w-1/7 bg-[#1e8fc6] gap-2 p-2">
                <span >
                    Matricula UNI
                </span>

            </div>
            <div className="flex justify-between items-center w-6/7 gap-4">
                <div>
                    
                </div>
                <div className="flex flex-col justify-end text-sm ">
                    <div><span>Bienvenid@!</span></div>
                    <div><span>Nombre</span></div>
                </div>
            </div>
        </header>
    );
}