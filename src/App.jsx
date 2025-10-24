
import './App.css'
import Image1 from './assets/2df283dbb4924c8ca63cbde78d0985cda55ec284.png'
import Image2 from './assets/32454dfa1af07952738c877992eff9d975c36b94 (1).png'
import Image3 from './assets/37930583169e54344ddeeab44dc997cde5df4920.jpg'
import Image4 from './assets/2190ffe32ed7d86a86654409645ba6157dc76f25 (1).jpg'
import Image5 from './assets/f97a323bb58cf346754ec7fec594e5f7e62bd8bf.jpg'
import Image6 from './assets/c2dd3ab33b3940f2661e4677037e3c941da45f98.jpg'
import Image7 from './assets/bcedc4b2b7d51499b885be3cbd4a2cfde3b64ad1.png'
function App() {
 

  return (
    <div id='main'>
      <header>
        <nav className='flex justify-between'>
          <div>
            <a className='font-Mukta  font-bold text-[24px] text-[#1565C0]' href="#">Cosmo</a>
          </div>
          <div id='div1' className='flex items-center gap-27 font-Mukta font-normal text-[20px]'>
            <a href="">Sales</a>
            <a href="">Hoodie</a>
            <a href="">Fashion</a>
            <a className='flex' href="">More <img id='arrow' className='w-3 h-3' src={Image7} alt="" /></a>

          </div>
          {/* searchbar */}

          <div className='flex items-center'>
           <div id='searchbar' className='border rounded-[2vw]'>
             <button id='btn'><img className='w-3.5 h-3.5' src="https://www.pngfind.com/pngs/m/54-544757_icons-logos-emojis-search-icon-png-grey-transparent.png" alt="" /></button>
            <input className='w-36 border-hidden border-amber-50 font-Mukta font-light text-[14px]' type="text" placeholder='Search...' />

           </div>


          </div>
           {/* searchbar */}

           {/* box */}


           <div className='flex items-center' >
            <div id='box' className=' flex items-center w-[39px] h-[25px] border rounded-[2vw]'>
              <img id='img1' className='w-4 h-[4]' src={Image1} alt="" />
              <p className='text-[14px] text-[#474747]'>0</p>

            </div>

           </div>
            {/* box */}


            {/* user */}
            <div className='flex items-center'>
              <div id='box1'>
                <img className='w-[30px] h-[30px]' src={Image2} alt="" />


              </div>
            </div>
             {/* user */}



        </nav>
      </header>

      <div className='flex'>


        <div id='div2' className='w-[375px] h-[461px]'>
          {/* breadcrumbs */}
          <nav aria-label="Breadcrumb">
  <ol class="flex items-center gap-1 text-sm font-normal text-[12px] text-[#474747]">
    <li>
      <a href="#" class="block transition-colors hover:text-gray-900"> HOME </a>
    </li>

    <li class="rtl:rotate-180">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        class="size-4"
        viewBox="0 0 20 20"
        fill="currentColor"
      >
        <path
          fill-rule="evenodd"
          d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
          clip-rule="evenodd"
        />
      </svg>
    </li>

    <li>
      <a href="#" class="block transition-colors hover:text-gray-900"> SALES </a>
    </li>

    <li class="rtl:rotate-180">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        class="size-4"
        viewBox="0 0 20 20"
        fill="currentColor"
      >
        <path
          fill-rule="evenodd"
          d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
          clip-rule="evenodd"
        />
      </svg>
    </li>

    <li>
      <a href="#" class="block transition-colors hover:text-gray-900"> HOODIE </a>
    </li>
  </ol>
</nav>

           {/* breadcrumbs */}
           {/* mainimg */}
           <div id='img3' className='w-[505px] h-[330px]  '>
            <img src={Image3} alt="" />


           </div><br /><br />
           {/* mainimg */}

           {/* bottomimg */}
           <div className='flex gap-28'>
            <img id='img4' className='w-[95px] h-[127px] ' src={Image4} alt="" />
            <img id='img5' className='w-[95px] h-[127px] ' src={Image5} alt="" />
            <img id='img6' className='w-[95px] h-[127px] ' src={Image6} alt="" />

           </div>
           {/* bottomimg */}










        </div>
        {/* next section */}
        <div id='div3' className='w-[685px] h-[432px]'>
          <p className='font-bold text-[52px] text-[#2D2D2D]'>Plaid Sleeve Kangaroo Pocket Drawstring Hoodie</p><br />
          <p className='font-semibold text-[26px]'>BY <span className='text-[#1565C0]'>COSMO FASHION</span></p><br />
          <div className='flex'>
          <div id='sixty' className='flex items-center'>
            <p  id='dollar'><span className='text-[#29B6F6] font-bold text-[16px]'>$</span></p>
            <p id='seven' className='text-[#1565C0] font-bold text-[32px]'>67</p>

          </div>


          <div id='save'>
             <p className='font-semibold text-[20px] text-[#29B6F6]'>Save 25%</p>
          <p className='font-medium text-[14px]'>Inclusive deal of the day</p>

          </div>
         
          
          
          </div><br />
          <p className='font-light text-[20px] text-[#000000]'>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. </p><br />
          <div id='qty' className='flex'>
            <button id='but'>
              <p className='text-[#7D7D7D] text-[16px] font-semibold'>QTY</p>
              <div className='flex'>
                <p className='text-[16px] font-semibold' id='two'>2</p>
                <img id='arr' className='w-3 h-3' src={Image7} alt="" />

              </div>
              
            </button>
            <div id='addbtn'>
              <button id='cart'  className='w-[169px] h-[46px] bg-[#1565C0] text-[#ffff]'>Add to Cart</button>

            </div>

            

          </div><br />

          <div id='last' className='flex'>
            <img id='use' className='w-[25px] h-[25px]' src={Image2} alt="" />
            <div id='alex'>
              <p className='font-medium text-[22px] text-[#474747]'>Alex Morningstar</p>
              <p className='font-medium text-[22px] text-[#474747]'>Contrary to popular belief</p>
              <p className='font-normal text-[#C4C4C4] text-[21px]'>Lorem ipsum is not simply random text. It has roots in a piece of classical latin</p>
            </div>
            <p id='star' className='text-[33px] text-[#1565C0]'><span className='text-[#1565C0]'>  ★★★★</span>☆</p>
          </div>
          
          

          
          

        </div>
         {/* next section */}





      </div>







    </div>
  )
}

export default App
