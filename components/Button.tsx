interface ButtonProps {
  text?: string
  width?: string
  bgColor?: string
}

export default function CustomButton({
  text = "Add to cart",
  width = "w-[270px]",
  bgColor = "bg-black"
}: ButtonProps) {

  return (
    <button
      className={`${width} h-[41px] ${bgColor} text-white hover:bg-gray-500 cursor-pointer rounded-md`}
    >
      {text}
    </button>
  )
}