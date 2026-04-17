from django.db import models

class EconIndicators(models.Model):
    date = models.DateField()
    gdp_value = models.FloatField()
    unemployment_rate = models.FloatField(null=True, blank=True)
    inflation_rate = models.FloatField(null=True, blank=True)
    consumer_confidence = models.FloatField(null=True, blank=True)

    class Meta:
        db_table = 'econindicators'
        managed = False
        ordering = ['date']

    def __str__(self):
        return f"EconIndicators(date={self.date}, gdp_value={self.gdp_value}, unemployment_rate={self.unemployment_rate}, inflation_rate={self.inflation_rate}, consumer_confidence={self.consumer_confidence})"