// Start coding here
/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react';

export function Button(props) {
    const {bgcolor, text} = props;
    return (
            <button css={css`
                color: #FFFFFF;
                background-color: ${bgcolor};
                width: 171.19px;
                height: 50px;
                font-size: 16px;
                border: none;
                border-radius: 4px;
            `}>
                {text}
                </button>
    );

}
