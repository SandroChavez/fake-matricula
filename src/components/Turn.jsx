import arrow from '../assets/timeline-left-arrow.png';

export default function Turn({ group, end }) {
  return (
    <div className="flex flex-col items-center justify-center w-full h-full text-black">
      <div>
        <div className='border-2 border-[#67c2ef] bg-[#f1fafe]'>
          <div><span>Turno {group}</span></div>
          <div>
            <div><span>Termina:</span></div>
            <div><span>{end.day} {end.time}</span></div>
          </div>
        </div>
        <div
          className='w-5 h-5'
          style={{ backgroundImage: `url(${arrow})` }}
        >  </div>
      </div>
      <div></div>
    </div>
  );
};
