const colors = {
    red: {
        light: 'bg-red-50',
        dark: 'bg-red-600'
    },
    
    green: {
        light: 'bg-green-50',
        dark: 'bg-green-600'
    },
    yellow: {
        light: 'bg-yellow-50',
        dark: 'bg-yellow-600'
    }
}

export default function InformationSection( {children, title, color, alert} ) {

    const variantColor = colors[color] || colors.red;

    return (
        <section className="flex flex-col gap-2 w-full p-4">
            <h1 className="text-black text-start text-3xl text-we font-thin">{title}</h1>
            <div className="flex flex-col gap-0.5">
                <div className={`${variantColor.light} flex justify-start items-center`}>
                    <span className={`${variantColor.dark} px-3 py-1 text-white text-xs`}>{alert}</span>
                </div>
                <div className="flex gap-4">
                    {/*Linea estetica*/}
                    <div className={`w-0.5 ${variantColor.dark}`}></div>
                    <div className="w-full">{children}</div>
                </div>
            </div>
            
        </section>
    )
}