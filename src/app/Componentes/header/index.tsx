export function Header(){
    return (
        <header className="flex px-2 py-4 bg-blue-900 text white">
            <div className="flex items-center justify-between w-full mx-auto mass-w-7x1">
                <div className="text-white">
                   <a href="http://localhost:3000"> <img src="https://cdn-icons-png.flaticon.com/512/3762/3762066.png" alt="" /></a>
                </div>
         <nav>
            <ul className="flex text-white items-center justifiy-center gap-7">
                <li><a href="../">Home</a></li>
                 <li><a href="/Sejunteconosco">Se junte conosco</a></li>
                 <li><a href="/Contatos">Contato</a></li>
                 <li><a href="/Sobrenos">Sobre nós</a></li>
            </ul>
         </nav>
    </div>
        </header>
    )
}