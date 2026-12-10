function AccessMessage({ age }) {
    return (
        <div className="access-card">
            <h2>Проверка возраста</h2>
            <p className="access-message">
                {age > 18
                    ? <span className='access-allowed'>Добро пожаловать!</span>
                    : <span className='access-denied'>Доступ запрещён</span>}
            </p>
        </div>
    );
}

export default AccessMessage