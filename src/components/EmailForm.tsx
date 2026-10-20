import styles from './EmailForm.module.css';

function EmailForm() {
    return (
        <>
            <form className={styles.emailForm}>
                <div>
                    <span>
                        To:
                    </span>
                    <input type="text" value="tommy.m.kroon@gmail.com" disabled />
                </div>

                <div>
                    <span>
                        From:
                    </span>
                    <input type="text"  />
                </div>

                <div className={styles.content}>
                    <textarea className={styles.content}  placeholder="Write here..." />
                </div>

                <button type="submit">Submit</button>
            </form>
        </>
    )
}

export default EmailForm