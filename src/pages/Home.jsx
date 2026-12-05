import React from "react";
import { Link } from "react-router-dom";
import { Box, Button, Container, Grid, Typography } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ProductCard from "../components/ProductCard";
import Loading from "../components/Loading";
import { useStore } from "../context/StoreContext";
const cats = [
  [
    "electronics",
    "Everyday tech",
    "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=800",
  ],
  [
    "jewelery",
    "The finishing touch",
    "https://media.istockphoto.com/id/2194578754/photo/elegant-golden-jewelry-with-decoration-on-wooden-background-top-view.jpg?s=612x612&w=0&k=20&c=EBd8_Q-w1AU0RIEbhgDb9q8T00bR9RYPgsQS8LGu5GQ=",
  ],
  [
    "men's clothing",
    "Modern essentials",
    "https://media.istockphoto.com/id/2233690865/photo/mens-casual-t-shirt-mockup-showcasing-a-stylish-young-adult-in-a-minimalist-setting.webp?a=1&b=1&s=612x612&w=0&k=20&c=21ni9VwA_w1bjiZvKfuV2DDXdqc3BaYheIejVVr5XzU=",
  ],
  [
    "women's clothing",
    "A softer statement",
    "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800",
  ],
];
export default function Home() {
  const { products, loading, error } = useStore();
  return (
    <>
      <section className="hero">
        <Container maxWidth="lg" className="hero-inner">
          <div className="hero-copy">
            <small className="eyebrow">THE EVERYDAY EDIT · 2026</small>
            <Typography variant="h1">
              Find your kind
              <br />
              of <em>everyday.</em>
            </Typography>
            <p>
              Considered pieces, useful discoveries and little upgrades that
              make the ordinary feel special.
            </p>
            <Button
              component={Link}
              to="/shop"
              variant="contained"
              endIcon={<ArrowForwardIcon />}
            >
              Explore the collection
            </Button>
            <span className="hero-note">A more thoughtful way to shop.</span>
          </div>
          <div className="hero-photo">
            <img
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1400"
              alt="Modern boutique"
            />
            <div className="hero-stamp">
              SHOPORA
              <strong>
                Good things
                <br />
                live here.
              </strong>
            </div>
          </div>
        </Container>
      </section>
      <Container maxWidth="lg" className="section">
        <div className="benefits">
          <span>✳ Curated everyday finds</span>
          <span>✳ Easy browsing, no fuss</span>
          <span>✳ A little something for everyone</span>
        </div>
        <div className="section-head">
          <div>
            <small className="eyebrow">A GOOD PLACE TO START</small>
            <Typography variant="h3">Shop by mood</Typography>
            <p>Explore a few of our favourite corners.</p>
          </div>
        </div>
        <Grid container spacing={2}>
          {cats.map(([cat, title, img]) => (
            <Grid item xs={6} md={3} key={cat}>
              <Link
                className="category-tile"
                to={`/shop?category=${encodeURIComponent(cat)}`}
              >
                <img src={img} alt="" />
                <strong>{title}</strong>
              </Link>
            </Grid>
          ))}
        </Grid>
        <div className="section-block">
          <div className="section-head">
            <div>
              <small className="eyebrow">SELECTED FOR YOU</small>
              <Typography variant="h3">The considered edit</Typography>
              <p>A few pieces worth a closer look.</p>
            </div>
            <Button component={Link} to="/shop">
              View all <ArrowForwardIcon />
            </Button>
          </div>
          {loading ? (
            <Loading />
          ) : error ? (
            <Typography color="error">{error}</Typography>
          ) : (
            <Grid container spacing={3}>
              {products.slice(0, 4).map((p) => (
                <Grid item xs={6} md={3} key={p.id}>
                  <ProductCard product={p} />
                </Grid>
              ))}
            </Grid>
          )}
        </div>
        <section className="editorial">
          <div>
            <small className="eyebrow">A BETTER LITTLE ROUTINE</small>
            <Typography variant="h2">
              Make room for
              <br />
              <em>something good.</em>
            </Typography>
            <p>
              Discover useful favourites and unexpected finds for your everyday.
            </p>
            <Button component={Link} to="/shop" variant="contained">
              Shop the edit
            </Button>
          </div>
          <img
            src="https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?w=1200"
            alt="Minimal interior"
          />
        </section>
        <div className="section-block">
          <div className="section-head">
            <div>
              <small className="eyebrow">ON THE RADAR</small>
              <Typography variant="h3">Trending right now</Typography>
            </div>
            <Button component={Link} to="/shop">
              See everything
            </Button>
          </div>
          {loading ? (
            <Loading />
          ) : (
            <Grid container spacing={3}>
              {products.slice(4, 8).map((p) => (
                <Grid item xs={6} md={3} key={p.id}>
                  <ProductCard product={p} />
                </Grid>
              ))}
            </Grid>
          )}
        </div>
      </Container>
    </>
  );
}
