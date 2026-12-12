import { Fragment } from 'react';

// Keep the original text (including spaces) readable when mobile hides the breaks.
export default function ArticleHeadlineText({ children }) {
  return String(children || '').split(/(?<=[?:])(?=\s*\S)/).map((part, index) => (
    <Fragment key={index}>
      {index > 0 && <br className="blog-article__desktop-break" />}
      {part}
    </Fragment>
  ));
}
