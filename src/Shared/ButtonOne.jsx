
import React from 'react'

const ButtonOne = (Props) => {
  return (
    <a
      href={Props.link}
      target={Props.download ? undefined : Props.target}
      download={Props.download || undefined}
      rel="noopener noreferrer"
      className="inline-block"
    >
      <button
        type="button"
        className={`${Props.color} cursor-pointer flex items-center justify-center gap-1 border-(--black) after:content-[""] text-white hover:text-white px-6 font-semibold py-3 rounded-[55px] uppercase duration-300 delay-75 text-xs md:text-sm`}
      >
        {Props.name}
        <span>{Props.icon}</span>
      </button>
    </a>
  )
}

export default ButtonOne
