export interface Card {
    success:   boolean;
    deck_id:   string;
    cards:     CardElement[];
    remaining: number;
}

export interface CardElement {
    code:   string;
    image:  string;
    images: Images;
    value:  string;
    suit:   string;
}

export interface Images {
    svg: string;
    png: string;
}