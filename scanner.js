window.QAScanner = {

    scan() {

        const elements = [];

        document
            .querySelectorAll("input, textarea, select, button")
            .forEach(el => {

                elements.push({

                    tag: el.tagName.toLowerCase(),

                    type: el.type || "",

                    id: el.id || "",

                    name: el.name || "",

                    placeholder: el.placeholder || "",

                    text: el.innerText || "",

                    label: this.findLabel(el)

                });

            });

        return elements;

    },

    findLabel(element) {

        if (element.labels && element.labels.length) {

            return element.labels[0].innerText.trim();

        }

        if (element.placeholder) {

            return element.placeholder;

        }

        if (element.name) {

            return element.name;

        }

        if (element.id) {

            return element.id;

        }

        return "Unknown";

    }

};