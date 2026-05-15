export default ({ message }: { message: string }) => {
    return <div className="formate-error-message" style={{ color: 'red' }}>
        {message}
    </div>;
};
