interface Props {
  title:string;
  value:string;
  className?:string;
}


export default function FloatingCard({
  title,
  value,
  className=""
}:Props){

  return (

    <div
      className={`
      absolute
      rounded-2xl
      border
      border-white/10
      bg-white/5
      px-5
      py-4
      backdrop-blur-xl
      shadow-xl
      ${className}
      `}
    >

      <p className="text-xs text-gray-400">
        {title}
      </p>

      <p className="mt-1 text-lg font-bold text-white">
        {value}
      </p>

    </div>

  );
}