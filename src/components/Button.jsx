// Start coding here
/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";


export default function Button(props) {
    const {color, text} = props;
    return (
        <button css={css`
            background-color: ${color};
            color: white;
            padding: 16px 65px;
            border-radius: 4px;
            gap: 8px;
            font-size: 16px;
            font-weight: 400;
            line-height: 18px;
            cursor: pointer;
            margin: 20px;
        `}>
            {text}
        </button>
    )
}
