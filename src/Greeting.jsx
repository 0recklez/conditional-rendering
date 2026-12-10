function Greeting() {
    const hour = new Date().getHours();
    let greetingContent = 0;
    let greetingClass = ''

    if (hour < 12) {
        greetingContent = 'Доброе утро!';
        greetingClass = 'morning';

    }
    else if (hour < 18) {
        greetingContent = 'Добрый день!'
        greetingClass = 'afternoon';
    } else {
        greetingContent = 'Добрый вечер!'
        greetingClass = 'evening';

    }
    return (
        <div className="greeting-card">
            <h2>Приветствие</h2>
            <p className={`greeting-message ${greetingClass}`}>
                {greetingContent}
            </p>
        </div>
    )
}

export default Greeting