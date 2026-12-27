import { Fragment } from 'react';
import { headlineLines } from '../../lib/headline-lines.js';

// Keep the original text (including spaces) readable when mobile hides the breaks.
export default function ArticleHeadlineText({ children }) {
  return headlineLines(children).map((part, index) => (
    <Fragment key={index}>
      {index > 0 && <br className="blog-article__desktop-break" />}
      {part}
    </Fragment>
  ));
}
