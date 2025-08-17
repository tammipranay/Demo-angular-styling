import { Component } from '@angular/core';

@Component({
  selector: 'app-styled-card',
  imports: [],
  templateUrl: './styled-card.html',
  styleUrl: './styled-card.css',
  styles: `h1{font-size:20px}`
})
export class StyledCard {

}

// to use inline styles, we can use styles property 
// @Component({
//   selector: 'app-styled-card',
//   templateUrl: './styled-card.html',
//   styles: [`.card { background-color: aqua; border: 1px solid black; border-radius: 10px; padding: 10px; }`]
// })

// to use external styles, we can use styleUrls property
// @Component({
//   selector: 'app-styled-card',
//   templateUrl: './styled-card.html',
//   styleUrls: ['./styled-card.css']
// })


//to multiple styles, we can use styleUrls property with an array
// @Component({
//   selector: 'app-styled-card',
//   templateUrl: './styled-card.html',
//   styleUrls: ['./styled-card.css', './another-style.css']
// })
//

// to use scoped styles, we can use the styleUrls property with the component decorator
// @Component({
//   selector: 'app-styled-card',
//   templateUrl: './styled-card.html',
//   styleUrls: ['./styled-card.css'],
//   encapsulation: ViewEncapsulation.Emulated // or None, ShadowDom
// })
// Note: ViewEncapsulation is imported from '@angular/core' if needed
// emulated is the default encapsulation mode in Angular, which scopes styles to the component
// and prevents styles from leaking out to other components
// None means no encapsulation, styles will be global
// ShadowDom means styles will be scoped to the component using Shadow DOM


// to use global styles, we can add styles in the styles.css file
// @Component({
//   selector: 'app-styled-card',
//   templateUrl: './styled-card.html',
//   styleUrls: ['./styled-card.css']
// })
// Note: styles.css is the global stylesheet in Angular applications
// to use component styles, we can use the styles property with the component decorator
