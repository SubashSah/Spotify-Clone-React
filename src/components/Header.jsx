import Button from "./Button"
export default function Header({ handleHamburgerButton }) {
  return (
    <>
      <header className="flex justify-between items-center">
        <div className="hamburger flex gap-3">
          <button onClick={handleHamburgerButton}>
            <img src="hamburger.svg" alt="" className="invert w-8.75 hidden cursor-pointer max-[990px]:block" />
          </button>

          <div className="flex w-6.5">
            <img src="less-than.svg" alt="" />
            <img src="greater-than.svg" alt="" />
          </div>
        </div>

        <div className="btnDownload flex gap-14 items-center">
          <div className="download flex gap-2.5 max-[630px]:flex-col max-[630px]:gap-y-0  ">
            <Button btnName='Premium' />
            <Button btnName='Support' />
            <Button btnName='Download' />
          </div>
          <div className="btn flex justify-center items-center gap-6.75 max-[630px]:flex-col max-[630px]:gap-3.25">
            <Button btnName='Sign up' classes="hover:text-[16.5px] w-15.25" />
            <button className="Log in font-bold bg-white w-24.25 h-12.5 rounded-[35px] text-black hover:text-[16.5px] cursor-pointer 
            max-[630px]:w-20 max-[630px]:h-8.25"
            >Log in</button>
          </div>
        </div>

      </header>
    </>
  )
}