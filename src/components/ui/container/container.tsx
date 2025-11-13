import { ReactNode } from 'react';
import s from './container.module.scss';

export const Container = ({ children }: { children: ReactNode }) => {
    return (
        <div className={s.container}>
            {children}
        </div>
    )
}