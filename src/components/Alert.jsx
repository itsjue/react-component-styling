// Start coding here
/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";




export default function Alert(props) {
    const {text,color,svg} = props
    return (
        <div css ={css`
            display: flex;
            flex-direction: row;
            justify-content: start;
            align-items: center;
            background-color: ${color};
            width: 650px;
            height: 76px;
            border-radius: 10px;
            margin: 31px;
            
        `}>
            <div css={css`margin-left: 20px;`}>
            <img src = {svg} />
            </div>
            <div css ={css`
                margin-left: 15px;
                font-size: 20px;
                font-weight: 700;
                line-height: 100%;
                color: #444444;
                `}>
                {text}
            </div>
        </div>
    )
}
