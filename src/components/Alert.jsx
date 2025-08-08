// Start coding here
/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";

export function Alert(props) {
  const { bgcolor, text, icon } = props;

  return (
    <div>
      <button
        css={css`
            display: flex;
            justify-content: start;
            align-items: center;
            background-color: ${bgcolor};
            color: black;
            width: 650px;
            height: 76px;
            border: none;
            border-radius: 10px;
            font-size: 20px;
            font-weight: bold;
            color: #444444;
            padding-left: 40px;
            gap: 20px;
        `}
        
      >
        <img src={icon} alt="icon" css={css`
            width: 30px;
            height: 30px;
            `} />
        {text}
      </button>
    </div>
  );
}
