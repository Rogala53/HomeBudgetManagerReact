import SlotCounter from 'react-slot-counter';

interface AnimatedNumberProps {
    value: number,
    name: string
}
export function AnimatedNumberComp({value, name}: AnimatedNumberProps) {
    return (
    <div className="animated-number-container">
        <h3>{name}</h3>
        <SlotCounter value={value} startFromLastDigit={true}/>
        <span className='animated-number-currency'> zł</span>
    </div>
    );
}
