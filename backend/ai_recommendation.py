
import json
import os
from google import genai
from google.genai import types


def generate_recommendations(preferences):

    api_key = os.getenv("GEMINI_API_KEY", "").strip()

    if not api_key:
        return demo_recommendations(preferences)

    client = genai.Client(api_key=api_key)
    model = os.getenv("GEMINI_MODEL", "gemini-3.8-flash")

    occasion = preferences.get("occasion", "Other")
    relationship = preferences.get("relationship", "Friend")
    age = preferences.get("age", "Not specified")
    budget = preferences.get("budget", 1000)
    interests = preferences.get("interests", "General")
    extra = preferences.get("preferences", "None")

    prompt = f"""
You are an intelligent and creative AI gift recommendation expert.

Generate EXACTLY 6 unique and practical gift recommendations.

RECIPIENT DETAILS:
Occasion: {occasion}
Relationship: {relationship}
Age: {age}
Budget: INR {budget}
Interests: {interests}
Additional preferences: {extra}

IMPORTANT RULES:

1. Every recommendation MUST be suitable for the selected occasion.
2. Never give the same generic gifts for different occasions.
3. Consider the recipient's relationship and age.
4. Match gifts with the recipient's hobbies and interests.
5. Every gift must be within the given budget.
6. Suggest six DIFFERENT types of gifts.
7. Avoid repeating gift ideas.
8. Provide realistic gift prices in Indian Rupees.
9. Explain why each gift is suitable for this particular recipient.
10. Give personalized recommendations, not generic suggestions.

Examples:
- Birthday: cakes, personalized accessories, hobby gifts.
- Anniversary: couple gifts, romantic hampers, photo frames.
- Wedding: home appliances, dinnerware, home decor.
- Graduation: backpacks, books, career accessories.
- Festival: festive hampers, traditional gifts, decor.
- Housewarming: indoor plants, kitchen accessories, home decor.
- Thank You: personalized tokens, books, appreciation hampers.

Return ONLY valid JSON in this format:

{{
    "explanation": "Short personalized explanation",
    "recommendations": [
        {{
            "name": "Gift name",
            "description": "Gift description",
            "estimated_price": "₹500",
            "why_it_fits": "Reason for recommending this gift"
        }}
    ]
}}
"""

    response = client.models.generate_content(
        model=model,
        contents=prompt,
        config=types.GenerateContentConfig(
            response_mime_type="application/json",
            temperature=0.9
        )
    )

    parsed = json.loads(response.text)

    recommendations = parsed.get("recommendations", [])
    explanation = parsed.get(
        "explanation",
        "Gift ideas selected for you."
    )

    if not isinstance(recommendations, list) or len(recommendations) < 6:
        raise ValueError("AI did not return six recommendations.")

    return recommendations[:6], explanation


def demo_recommendations(preferences):

    occasion = str(preferences.get("occasion", "Other")).lower()
    relationship = preferences.get("relationship", "Friend")
    interest = preferences.get("interests", "general interests")
    budget = float(preferences.get("budget", 1000))

    gift_ideas = {

        "birthday": [
            ("Personalized Birthday Cake", "A customized cake with their name and favourite flavour."),
            ("Personalized Photo Frame", "A beautiful frame featuring memorable photographs."),
            ("Smart Watch", "A stylish smartwatch for daily activities."),
            ("Hobby Gift Kit", f"A creative kit related to {interest}."),
            ("Perfume Gift Set", "A fragrance collection for everyday use."),
            ("Birthday Surprise Hamper", "A collection of chocolates, accessories and small surprises.")
        ],

        "anniversary": [
            ("Couple Photo Frame", "A personalized frame featuring special memories."),
            ("Romantic Gift Hamper", "A collection of thoughtful gifts for couples."),
            ("Personalized Couple Mug", "Matching mugs with customized names."),
            ("Memory Scrapbook", "A scrapbook filled with memorable moments."),
            ("Couple Watches", "Matching watches for a special occasion."),
            ("Romantic Dinner Voucher", "A dinner experience to celebrate together.")
        ],

        "wedding": [
            ("Premium Dinnerware Set", "An elegant dinnerware set for a new home."),
            ("Home Decor Collection", "Beautiful decorative accessories for the couple."),
            ("Luxury Bedsheet Set", "A comfortable premium bedding collection."),
            ("Kitchen Appliance", "A useful appliance for their new household."),
            ("Personalized Couple Nameplate", "A customized nameplate for their home."),
            ("Premium Gift Hamper", "A curated collection of useful household gifts.")
        ],

        "graduation": [
            ("Professional Backpack", "A stylish backpack for college or work."),
            ("Wireless Headphones", "Headphones for learning and entertainment."),
            ("Personalized Notebook Set", "A premium stationery collection."),
            ("Smart Watch", "A useful accessory for everyday productivity."),
            ("Career Development Books", "Books to support their future career."),
            ("Laptop Accessories Kit", "Useful accessories for their professional journey.")
        ],

        "festival": [
            ("Traditional Gift Hamper", "A festive collection of sweets and treats."),
            ("Decorative Lights", "Beautiful lights for festive decorations."),
            ("Traditional Clothing", "Festive ethnic wear and accessories."),
            ("Sweets Collection", "A selection of delicious festive sweets."),
            ("Decorative Pooja Set", "A traditional decorative pooja collection."),
            ("Festive Home Decor", "Decorative accessories for celebrating the festival.")
        ],

        "housewarming": [
            ("Indoor Plant Collection", "Beautiful plants to brighten the new home."),
            ("Kitchen Organizer Set", "Useful organizers for a modern kitchen."),
            ("Decorative Wall Art", "Elegant artwork for home decoration."),
            ("Dinnerware Collection", "A stylish collection for everyday dining."),
            ("Personalized Nameplate", "A customized nameplate for the new house."),
            ("Home Fragrance Set", "Candles and diffusers for a pleasant atmosphere.")
        ],

        "thank you": [
            ("Personalized Thank You Frame", "A customized frame expressing appreciation."),
            ("Premium Chocolate Box", "A delicious collection of chocolates."),
            ("Personalized Coffee Mug", "A thoughtful mug with a special message."),
            ("Indoor Plant", "A beautiful plant as a lasting token of appreciation."),
            ("Book Gift Set", f"A book related to {interest}."),
            ("Appreciation Hamper", "A thoughtful collection of small gifts.")
        ],

        "other": [
            ("Personalized Gift", "A customized gift based on their personality."),
            ("Hobby Gift Kit", f"A gift kit related to {interest}."),
            ("Experience Voucher", "A memorable activity or experience."),
            ("Useful Accessories", "A practical everyday accessory."),
            ("Premium Gift Set", "A carefully selected gift collection."),
            ("Creative Gift Hamper", "A collection of thoughtful surprises.")
        ]
    }

    ideas = gift_ideas.get(occasion, gift_ideas["other"])

    recommendations = []

    for name, description in ideas:

        recommendations.append({
            "name": name,
            "description": description,
            "estimated_price": f"Within ₹{budget:,.0f}",
            "why_it_fits": (
                f"This gift is selected for the {occasion} occasion "
                f"and is suitable for your {relationship}. "
                f"It considers their interest in {interest}."
            )
        })

    explanation = (
        f"Here are six gift ideas selected for your {occasion}, "
        f"keeping your relationship, interests and budget in mind."
    )

    return recommendations, explanation
