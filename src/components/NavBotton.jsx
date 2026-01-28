export default function NavBotton( { children, tittle } ) {
    return (
        <div className="flex flex-row items-center gap-3 p-1 hover:bg-gray-600 cursor-pointer">

           {children}
           <span>{tittle}</span> 

        </div>  
    );
}